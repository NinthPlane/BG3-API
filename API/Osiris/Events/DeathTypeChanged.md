### Description

A very specific type of event, called if a character already has a registered type of death (such as `DEATHTYPE:Physical`) and this has changed due to player actions (such as blowing up a body, making it `DEATHTYPE:Explode`)

### Further Information

This call relies on the `_Entity` already being dead, firstly, so will not fire on their death.

Secondly, the output of `_DeathType` will be the Entity’s original type of death, rather than what it has changed to.

### Full Definitions

`event DeathTypeChanged((GUIDSTRING)_Entity, (DEATHTYPE)_NewDeathType)`

### Example(s)

```
IF
DeathTypeChanged((GUIDSTRING)_Entity, (DEATHTYPE)_DeathType)
AND
_NewDeathType == DEATHTYPE.Explode
THEN
SetFlag(_Flag)
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DeathTypeChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DeathTypeChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=DeathTypeChanged)
