### Description

Unlock an item (typically a door or container).

### Further Information

You can optionally add a character to the call as the source of the unlock. This can be useful if you intend to react to the unlock with an event like `Unlocked`.

### Full Definitions

`call Unlock((ITEM)_Item, (CHARACTER)_Character)`

`call Unlock((ITEM)_Item)`

### Example(s)

```
PROC
PROC_UnlockDoor()
THEN
Unlock((ITEM)_Door, (CHARACTER)_Guard);

PROC
PROC_UnlockOtherDoor()
THEN
Unlock((ITEM)_OtherDoor);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Unlock)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Unlock)
- [Source](https://docs.baldursgate3.game/index.php?title=Unlock)
