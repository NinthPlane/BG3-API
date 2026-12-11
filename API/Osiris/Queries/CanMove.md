### Description

A query that checks whether the `_Character` reference is able to move, and not under any movement restricting status/effects.

Parameters:

- `_Character` - The character to check if they have the ability to move
- `_Bool` - Value of 0 means the character is unable to move, 1 means able

### Further Information

This also checks whether the character is out of movement resources. If that isn’t a factor you want to consider, an alternative is IsMovementBlocked.

### Full Definitions

`query CanMove((CHARACTER)_Character, [out](INTEGER)_Bool)`

### Example(s)

```
IF
ObjectTimerFinished(_KurwinCoffin_BuriedMan, "KurwinCoffin_BuriedManSpotCheck")
AND
CanMove(_KurwinCoffin_BuriedMan, 1)
THEN
PROC_KurwinCoffin_RetreatEast(_KurwinCoffin_BuriedMan);
```

### See Also

- [IsMovementBlocked](IsMovementBlocked.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanMove)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanMove)
- [Source](https://docs.baldursgate3.game/index.php?title=CanMove)
