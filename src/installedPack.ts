// @ts-ignore
import { Advancement, give } from "sandstone";

type Item = Parameters<typeof give>[1];

export class InstalledPack {
  private static root = () => Advancement("global:root", { display: { icon: { id: "minecraft:knowledge_book" }, title: "Installed Datapacks", description: "", background: "minecraft:block/gray_concrete" }, criteria: { trigger: { trigger: "minecraft:tick" } } });

  // @ts-ignore
  private static parent = () => Advancement("global:prodigegasy", { display: { icon: { id: "minecraft:player_head", components: { "minecraft:profile": { name: "ProdigeGasy" } } }, title: "ProdigeGasy", description: "", show_toast: false, announce_to_chat: false }, parent: "global:root", criteria: { requirement: { trigger: "minecraft:tick" } } });

  public static load(name: string, item: Item, title: string, description: string) {
    this.root();
    this.parent();

    Advancement(`global:${name}`, {
      // @ts-ignore
      display: {
        icon: {
          id: item,
          components: {
            "minecraft:enchantment_glint_override": true
          }
        },
        title: title,
        description: description,
        show_toast: false,
        announce_to_chat: false
      },
      parent: "global:prodigegasy",
      criteria: {
        trigger: {
          trigger: "minecraft:tick"
        }
      }
    });
  }
}