### Description

Changes the color of the outline & icon for every local character with faction `_Faction` in the current level + all global characters with faction `_Faction`. If `_Bool` is **1**, then if `_Character` is dead or when it dies, its items keep a red outline, and its corpse also gets a red outline. Additionally, the cursor shows that picking up/looting them is forbidden. If `_Bool` is **0**, they will have a white outline and no "forbidden" cursors.

If not called, the default for a corpse is that its items and corpse are not owned.

### Further Information

- This call in itself does not affect whether or not picking up the items/looting the character is a crime. For that, use `DB_OwnedCorpse` (which also uses this API to communicate the state)
- The result of [GetOwner](../Queries/GetOwner.md) is not affected either by this call, and as a result neither are whether [CharacterStoleItem](../Events/CharacterStoleItem.md) and [RequestCanLoot](../Events/RequestCanLoot.md) events are fired

### Full Definitions

`call FactionSetLootOwned((FACTION)_Faction, (INTEGER)_Bool)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FactionSetLootOwned)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FactionSetLootOwned)
- [Source](https://docs.baldursgate3.game/index.php?title=FactionSetLootOwned)
