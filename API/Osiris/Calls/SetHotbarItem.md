### Description

Adds `_Item` to `_Player`’s hotbar.

Parameters:

- `_Player`: The player whose hotbar should receive the item
- `_Item`: The item that should be added to the hotbar

### Full Definitions

`call SetHotbarItem((CHARACTER)_Player, (ITEM)_Item)`

### Example(s)

```
IF
TemplateAddedTo((ITEMROOT)S_DebugBookRoot,(ITEM)_DebugBook,_Player, _)
AND
DB_Players((CHARACTER)_Player)
THEN
SetHotbarItem(_Player,_DebugBook);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetHotbarItem)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetHotbarItem)
- [Source](https://docs.baldursgate3.game/index.php?title=SetHotbarItem)
