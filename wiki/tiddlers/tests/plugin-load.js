/* global describe, it, expect, $tw */
describe('Plugin packaging', function () {
  for (const title of ["$:/plugins/whitefall/obsidian-vault"]) {
    it('loads bundled tiddlers for ' + title, function () {
      const plugin = $tw.wiki.getPluginInfo(title);
      expect(plugin).toBeDefined();
      expect(Object.keys(plugin.tiddlers).length).toBeGreaterThan(0);
    });
  }
});
