### Description

Returns whether `_Item` is in a container. An item is considered a container if it has an open/close use action.

### Full Definitions

`query IsContainer((ITEM)_Item, [out](INTEGER)_IsContainer)`

### Example(s)

```
IF
AddedTo(_DangerousBook_Tome, _Container, _)
AND
DB_Players(_Player)
AND
_Container != _Player
AND
GetFlag((FLAG)_DangerousBook_State_BookOwner, _Player, 1)
AND
IsCharacter(_Container, 0)
AND
IsContainer((ITEM)_Container, 1)
THEN
DB_FOR_DangerousBook_MoveTome(_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsContainer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsContainer)
- [Source](https://docs.baldursgate3.game/index.php?title=IsContainer)
