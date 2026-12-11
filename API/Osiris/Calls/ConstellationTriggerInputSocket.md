### Description

Triggers the input socket of an object.

Params:

- `_ConstellationObject`: The object the input socket of which to trigger
- `_InputSocketName`: Name of the socket to be triggered
- `_Sender`: The socket event will be sent as if originating from this object.
- `_ObjectParam`: The param to be sent with the event. Typically null, except for specific configs.

### Full Definitions

`call ConstellationTriggerInputSocket((GUIDSTRING)_ConstellationObject, (STRING)_InputSocketName, (GUIDSTRING)_Sender, (GUIDSTRING)_ObjectParam)`

### Example(s)

```
IF
TimerFinished(_DirtMoundStr)
AND
DB_Shovel_RemoteMoundTimer(_DirtMound, _DirtMoundStr, _Player)
THEN
NOT DB_Shovel_RemoteMoundTimer(_DirtMound, _DirtMoundStr, _Player);
ConstellationTriggerInputSocket(_DirtMound, "Reveal", _Player, NULL_00000000-0000-0000-0000-000000000000);
SetForceUpdate(_DirtMound, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ConstellationTriggerInputSocket)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ConstellationTriggerInputSocket)
- [Source](https://docs.baldursgate3.game/index.php?title=ConstellationTriggerInputSocket)
