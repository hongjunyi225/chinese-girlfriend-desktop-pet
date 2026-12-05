# -*- coding: utf-8 -*-
"""Matte a portrait clip and encode it as a VP9 webm with a real alpha channel.

Usage:
    python make_alpha_gpu.py --src path/to/clip.mp4 --clip newname

Requires: onnxruntime (GPU build preferred), Pillow, numpy, ffmpeg on PATH,
and the RMBG-1.4 model at --model (default: ./rmbg14.onnx, download from
https://hf-mirror.com/briaai/RMBG-1.4/resolve/main/onnx/model.onnx).

Output: <outdir>/<clip>_alpha.webm  (VP9, yuva420p, alpha_mode=1)
"""
import argparse, glob, os, subprocess, time
import numpy as np
import onnxruntime as ort
from PIL import Image


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True, help="input mp4/mov clip")
    ap.add_argument("--clip", required=True, help="clip name, e.g. wave")
    ap.add_argument("--model", default="rmbg14.onnx")
    ap.add_argument("--outdir", default=".")
    ap.add_argument("--workdir", default="_work")
    ap.add_argument("--ffmpeg", default="ffmpeg")
    ap.add_argument("--crf", default="32")
    args = ap.parse_args()

    work = os.path.join(args.workdir, args.clip)
    fin, fout = os.path.join(work, "frames"), os.path.join(work, "alpha")
    for d in (fin, fout):
        os.makedirs(d, exist_ok=True)

    if not glob.glob(os.path.join(fin, "*.png")):
        subprocess.run([args.ffmpeg, "-y", "-v", "error", "-i", args.src,
                        os.path.join(fin, "f%04d.png")], check=True)
    frames = sorted(glob.glob(os.path.join(fin, "*.png")))

    sess = ort.InferenceSession(args.model,
                                providers=["CUDAExecutionProvider", "CPUExecutionProvider"])
    inp = sess.get_inputs()[0].name
    print("matte on", sess.get_providers()[0], "frames", len(frames), flush=True)

    t0 = time.time()
    for p in frames:
        im = Image.open(p).convert("RGB")
        w, h = im.size
        x = np.asarray(im.resize((1024, 1024), Image.BILINEAR)).astype(np.float32) / 255.0
        x = (x - 0.5).transpose(2, 0, 1)[None]
        out = np.squeeze(sess.run(None, {inp: x})[0])
        lo, hi = float(out.min()), float(out.max())
        m = (out - lo) / (hi - lo + 1e-8)
        a = Image.fromarray((m * 255).astype(np.uint8), "L").resize((w, h), Image.BILINEAR)
        rgba = im.copy()
        rgba.putalpha(a)
        rgba.save(os.path.join(fout, os.path.basename(p)))
    print("matte done %.1fs, encoding" % (time.time() - t0), flush=True)

    dst = os.path.join(args.outdir, args.clip + "_alpha.webm")
    subprocess.run([args.ffmpeg, "-y", "-v", "error", "-framerate", "24",
                    "-i", os.path.join(fout, "f%04d.png"),
                    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p",
                    "-crf", args.crf, "-b:v", "0", "-auto-alt-ref", "0",
                    "-row-mt", "1", "-an", dst], check=True)
    print("DONE %.2f MB -> %s" % (os.path.getsize(dst) / 1048576.0, dst), flush=True)


if __name__ == "__main__":
    main()
