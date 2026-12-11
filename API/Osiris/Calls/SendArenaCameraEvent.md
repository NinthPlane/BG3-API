### Description

`SendArenaCameraEvent` starts an “arena camera“, also called a “combat event camera”. Arena cameras are special cinematics that don’t interrupt the combat like a normal dialogue, but shows something special happening within the combat, usually on a certain combat participant’s turn.

### Full Definitions

`call SendArenaCameraEvent((GUIDSTRING)_SourceEntity, (GUIDSTRING)_TargetEntity, (STRING)_Event)`

### Example(s)

```
PROC
PROC_ArenaCamera_Start()
AND
DB_Players(_Player)
AND
DB_InRegion(_Player, (TRIGGER)_AltarArea_DialogTrigger)
THEN
SendArenaCameraEvent(_Player, _Orin, "Ritual_ArenaCamEvent");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SendArenaCameraEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SendArenaCameraEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=SendArenaCameraEvent)
