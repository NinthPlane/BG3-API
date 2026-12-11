### Description

This event triggers when the Story\_Fallback use action is used on an item.

E.g. the player tries to go through a hole that only small or smaller creatures can fit through. The hole is an item that has multiple use actions. The first two are for small and tiny creatures to go through it (Teleport actions) the last use action is Story\_Fallback, which triggers this event. We can catch this event and trigger an AD to inform the player why they failed to go through the hole.

The event returns what `_Character` failed using what `_Item`.

### Further Information

The Story\_Fallback action can be assigned in the editor in the sidebar, under “Use Actions”

### Full Definitions

`event InteractionFallback((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
InteractionFallback(_Player,_Item)
AND
IsTagged(_Item,_TELEPORTER_HOLE_TINY,1)
THEN
PROC_TryStartAD(_PAD_TeleporterHole_Tiny,_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+InteractionFallback)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=InteractionFallback)
- [Source](https://docs.baldursgate3.game/index.php?title=InteractionFallback)
