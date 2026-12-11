### Description

Deletes `_Character` if it was marked as temporary at creation.

### Further Information

`_Character` is permanently removed and does not die (will not trigger death related events).

### Full Definitions

`call RequestDeleteTemporary((CHARACTER)_Character)`

### Example(s)

```
IF
Died(_Zombie)
AND
DB_GLO_Spells_AnimateDead(_Zombie, _Owner)
THEN
NOT DB_GLO_Spells_AnimateDead(_Zombie, _Owner);
RequestDeleteTemporary((CHARACTER)_Zombie);
```

### See Also

- [RequestDelete](RequestDelete.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestDeleteTemporary)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestDeleteTemporary)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestDeleteTemporary)
