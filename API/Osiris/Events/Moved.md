### Description

Thrown whenever an item has moved for one of the following reasons:

- It was scattered, picked up, dropped, moved or teleported.

### Full Definitions

`event Moved((ITEM)_Item)`

### Example(s)

```
IF
Moved(_Backpack)
THEN
SetFlag((FLAG)_FoundBackpack);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Moved)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Moved)
- [Source](https://docs.baldursgate3.game/index.php?title=Moved)
