/** Project labels from the world matrices that were used for the current WebGL frame. */
export function createLabelTracker(registry, elements, dom, state, layers) {
  const labels = Object.values(registry).map(({ data, mesh, groupType }) => ({
    mesh,
    element: elements[data.id],
    layer: data.id === "milkyway" ? layers.milkyway : layers[groupType],
    isMoon: data.id === "moon",
    priority: groupType === "solar" ? 0 : groupType === "star" ? 1 : 2,
    width: 0,
    height: 0,
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    drawnX: NaN,
    drawnY: NaN,
    distance: Infinity,
    shown: false,
    accepted: false,
  }));
  const header = document.getElementById("app-header");
  const blockers = [header, dom.bottomSheet, dom.floatingControls];
  const excluded = [],
    candidates = [],
    placed = [];
  const worldToClip = new THREE.Matrix4();
  const clip = new THREE.Vector4();
  let dirty = true,
    width = 0,
    height = 0;

  function invalidate() {
    dirty = true;
  }
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(invalidate);
    for (const el of [
      ...blockers,
      dom.labelsLayer,
      dom.catalogDrawer,
      dom.overflowMenu,
    ])
      observer.observe(el);
    for (const label of labels) observer.observe(label.element);
  }
  function measure() {
    // Group layout reads. Hidden labels keep their box dimensions via visibility.
    const layerBox = dom.labelsLayer.getBoundingClientRect();
    width = layerBox.width;
    height = layerBox.height;
    excluded.length = 0;
    for (const el of blockers) excluded.push(el.getBoundingClientRect());
    if (!dom.overflowMenu.hidden)
      excluded.push(dom.overflowMenu.getBoundingClientRect());
    if (state.catalogOpen) {
      // Reserve the final fixed-position drawer bounds even while it slides in.
      const drawer = dom.catalogDrawer;
      const left = drawer.offsetLeft,
        top = drawer.offsetTop;
      excluded.push({
        left,
        top,
        right: left + drawer.offsetWidth,
        bottom: top + drawer.offsetHeight,
      });
    }
    for (const label of labels) {
      const box = label.element.getBoundingClientRect();
      label.width = box.width;
      label.height = box.height;
    }
    dirty = false;
  }
  function intersects(a, b, gap) {
    return (
      a.left < b.right + gap &&
      a.right > b.left - gap &&
      a.top < b.bottom + gap &&
      a.bottom > b.top - gap
    );
  }
  function collides(label, boxes, gap) {
    for (let i = 0; i < boxes.length; i++)
      if (intersects(label, boxes[i], gap)) return true;
    return false;
  }
  function compare(a, b) {
    return a.priority - b.priority || a.distance - b.distance;
  }
  function hide(label) {
    if (!label.shown) return;
    label.element.style.visibility = "hidden";
    label.shown = false;
  }
  function update(camera) {
    if (!state.showLabels) return;
    if (state.selectedId) {
      for (const label of labels) hide(label);
      return;
    }
    if (dirty) measure();
    worldToClip.multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    );
    candidates.length = 0;
    placed.length = 0;
    for (const label of labels) {
      label.accepted = false;
      if (!label.layer.visible || (label.isMoon && state.zoomNorm >= 9))
        continue;
      const m = label.mesh.matrixWorld.elements;
      clip.set(m[12], m[13], m[14], 1).applyMatrix4(worldToClip);
      if (clip.w <= 0 || Math.abs(clip.z) > clip.w) continue;
      const x = ((1 + clip.x / clip.w) * width) / 2;
      const y = ((1 - clip.y / clip.w) * height) / 2;
      label.left = x - label.width / 2;
      label.top = y - label.height * 1.4;
      label.right = label.left + label.width;
      label.bottom = label.top + label.height;
      if (
        label.left < 8 ||
        label.right > width - 8 ||
        label.top < 8 ||
        label.bottom > height - 8
      )
        continue;
      if (collides(label, excluded, 8)) continue;
      const dx = x - width / 2,
        dy = y - height / 2;
      // A small preference for already visible labels avoids ties flickering during a pan.
      label.distance = dx * dx + dy * dy - (label.shown ? 64 : 0);
      candidates.push(label);
    }
    candidates.sort(compare);
    for (const label of candidates) {
      if (collides(label, placed, 6)) continue;
      label.accepted = true;
      placed.push(label);
    }
    for (const label of labels) {
      if (!label.accepted) {
        hide(label);
        continue;
      }
      const x = Math.round(label.left * 1000) / 1000,
        y = Math.round(label.top * 1000) / 1000;
      if (x !== label.drawnX || y !== label.drawnY) {
        label.element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        label.drawnX = x;
        label.drawnY = y;
      }
      if (!label.shown) {
        label.element.style.visibility = "visible";
        label.shown = true;
      }
    }
  }
  return { update, invalidate };
}
