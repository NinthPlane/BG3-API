### Description

Returns random position inside of `_Trigger`.

### Further Information

- Works only with Box and Sphere triggers.
- The query backend ensures that the random position will be on the ai gird if possible.

### Full Definitions

`query TriggerGetRandomPosition((TRIGGER)_Trigger, [out](REAL)_X, [out](REAL)_Y, [out](REAL)_Z)`

### Example(s)

```
PROC
PROC_PetrifiedDrow_RevealSpectator((CHARACTER)_Player, (CHARACTER)_Creature)
AND
DB_PetrifiedDrow_PetrifiedCreatures(_Creature, _, _, _, _, _AppearArea, _, _)
AND
TriggerGetRandomPosition(_AppearArea, _X, _Y, _Z)
AND
QRY_OnlyOnce("PetrifiedDrow_Reveal")
THEN
TeleportToPosition(_PetrifiedDrow_Spectator, _X, _Y, _Z, "PetrifiedDrow_SpectatorTeleported", 0, 0, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerGetRandomPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerGetRandomPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerGetRandomPosition)
