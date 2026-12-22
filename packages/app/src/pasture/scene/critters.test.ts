import { expect, test } from "bun:test"
import { PerspectiveCamera, Scene } from "three"
import { createCritters } from "./critters"

test("Casper rocks both ways on his back, gets up and can still hop mid-roll", () => {
  const field = createCritters(new Scene())
  const camera = new PerspectiveCamera()
  const rig = field.root.children.flatMap((group) => group.children).find((child) => child.userData.critterID === "casper")
  if (!rig) throw new Error("Casper is missing from the pasture")
  const standing = rig.position.clone()
  let left = false
  let right = false
  let recovered = false
  for (let frame = 1; frame <= 120 * 60; frame++) {
    field.tick(1 / 60, frame / 60, camera)
    const angle = rig.rotation.z
    if (recovered && angle > Math.PI * 0.95) {
      field.poke("casper")
      field.tick(1 / 60, (frame + 1) / 60, camera)
      expect(rig.rotation.z).toBe(0)
      expect(rig.position.x).toBe(0)
      expect(rig.parent?.position.y).toBeGreaterThan(0)
      field.dispose()
      return
    }
    if (angle > Math.PI + 0.3) left = true
    if (left && angle < Math.PI - 0.3 && angle > Math.PI / 2) right = true
    if (!recovered && right && angle === 0) {
      expect(rig.position).toEqual(standing)
      recovered = true
    }
  }
  throw new Error("Expected two rolls in the seeded pasture simulation")
})
