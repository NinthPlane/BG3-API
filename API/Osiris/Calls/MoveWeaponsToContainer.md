### Description

Moves the weapons currently equipped by a character to a container

Parameters:

- `_Character`: The character whose weapons are moved.
- `_Container`: The container to which weapons are moved.

### Full Definitions

`call MoveWeaponsToContainer((CHARACTER)_Character, (ITEM)_Container)`

### Example(s)

```
IF
ArmedTrapUsed(_Character, _DisarmChest)
THEN
MoveWeaponsToContainer(_Character, _DisarmChest);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MoveWeaponsToContainer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MoveWeaponsToContainer)
- [Source](https://docs.baldursgate3.game/index.php?title=MoveWeaponsToContainer)
