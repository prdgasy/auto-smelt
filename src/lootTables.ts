import { give, LootTable } from "sandstone";
import { BlockStatic } from "sandstone/commands";

type Item = Parameters<typeof give>[1];

function generateLoot(blocks: BlockStatic[], out: Item) {
  for (const b of blocks) {
    LootTable(`minecraft:blocks/${b}`, {
      type: 'minecraft:block',
      pools: [
        {
          rolls: 1,
          entries: [
            {
              type: 'minecraft:item',
              name: `minecraft:${out}`,
            },
          ],
        },
      ],
    });
  }
}

// Iron
generateLoot([
  'iron_ore',
  'deepslate_iron_ore',
], 'iron_ingot');

// Gold
generateLoot([
  'gold_ore',
  'deepslate_gold_ore',
], 'gold_ingot');

// Copper
generateLoot([
  'copper_ore',
  'deepslate_copper_ore',
], 'copper_ingot');

// Netherite
generateLoot([
  'ancient_debris',
], 'netherite_scrap');
