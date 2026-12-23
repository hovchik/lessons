/**
 * Webpack loader: backport of facebook/react#35494 to the React bundled in Next 15.
 * When a chunk is still loading, React begins an element again but had already moved on to its
 * first child, so it took correct server HTML for a mismatch (error #418) and redrew the page.
 * Delete this and its rule in next.config.ts when moving to Next 16.2 or later, which has the fix.
 */
module.exports = function (source) {
  const before = /case 5:\s*resetHooksOnUnwind\((\w+)\);/g;
  if (source.match(before)?.length !== 1) throw new Error("React changed: check whether patches/react-hydration-replay.cjs is still needed");
  return source.replace(
    before,
    `$&
      if ($1 === hydrationParentFiber) {
        popToNextHostParent($1);
        if (!isHydrating) isHydrating = true;
        else if ($1.stateNode != null) nextHydratableInstance = $1.stateNode;
      }`,
  );
};
