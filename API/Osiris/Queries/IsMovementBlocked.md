### Description

A query to use to see if a character is blocked from being able to move.

Parameters:

- `_Character` - The character to check if they have the ability to move
- `_Bool` - Value of 0 means the character does not have their movement blocked, 1 means they do

### Further Information

Unique from [CanMove](CanMove.md) in that it ignores checking movement resources, only focusing on if something prevents movement.

### Full Definitions

`query IsMovementBlocked((CHARACTER)_Character, [out](INTEGER)_Bool)`

### Example(s)

```
IF
FlagSet((FLAG)_Event_MarcusToBalcony, _, _)
AND
IsMovementBlocked((CHARACTER)_FlamingSpy, 0)
THEN
CharacterMoveTo((CHARACTER)_FlamingSpy, _MarcusBalconyPoint, "Stroll", "");
```

### See Also

- [CanMove](CanMove.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsMovementBlocked)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsMovementBlocked)
- [Source](https://docs.baldursgate3.game/index.php?title=IsMovementBlocked)
