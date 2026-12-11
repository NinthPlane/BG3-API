### Description

An event sent when a `_Character` has successfully progressed to the state of being Dead.

### Further Information

Be aware that this is not dependent on a character being in `DB_Dead` as there are clauses to ensure they are added to this in the eventuality that this event fires. This is a deeper rooted code understanding of the character being dead.

### Full Definitions

`event Died((CHARACTER)_Character)`

### Example(s)

```
IF
Died(_Character)
THEN
SetFlag(_Flag);
```

### See Also

- [IsDead](../Queries/IsDead.md)
- [Dying](Dying.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Died)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Died)
- [Source](https://docs.baldursgate3.game/index.php?title=Died)
