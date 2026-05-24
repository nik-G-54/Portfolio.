"use client";
import { Terminal } from "@/components/ui/terminal";

export default function TerminalDemo() {
  return (
    <section className="w-full py-10 md:py-20">
      <Terminal
        commands={[
          "git clone git@github.com:nik-G-54/React3Fiber.git",
          "npm install && npm run build",
          "npm run test:e2e",
          "vercel --prod",
        ]}
        outputs={{
          0: [
            "Cloning into 'React3Fiber'...",
            "remote: Enumerating objects: 382, done.",
            "remote: Counting objects: 100% (382/382), done.",
            "Receiving objects: 100% (382/382), 1.4 MB | 4.8 MB/s, done.",
            "Resolving deltas: 100% (214/214), done.",
          ],
          1: [
            "added 281 packages in 4s",
            "vite v5.4.21 building for production...",
            "✓ 142 modules transformed.",
            "dist/index.html                     0.9 kB",
            "dist/assets/index-BbqC-279.js      420.2 kB",
            "✓ built in 2.8s",
          ],
          2: [
            "Running e2e web tests...",
            " PASS  tests/3d-canvas.spec.ts (2.8s)",
            "✔ E2E validation completed successfully! [99.9% uptime]",
          ],
          3: [
            "Deploying project to Vercel...",
            "Production: https://react3fiber-nik-g-54.vercel.app",
            "✔ Project successfully deployed [live]",
          ],
        }}
        typingSpeed={40}
        delayBetweenCommands={1200}
      />
    </section>
  );
}
