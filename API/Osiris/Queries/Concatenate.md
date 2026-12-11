### Description

Concatenates `_StringA` and `_StringB` and returns string `_Result` as the result of concatenation.

### Full Definitions

`query Concatenate((STRING)_StringA, (STRING)_StringB, [out](STRING)_Result)`

### Example(s)

```
IF
DB_OneShotPartyTrigger(_Trigger)
AND
DB_OneShotPlayerTrigger(_Trigger)
AND
GUIDToString(_Trigger, _TriggerName)
AND
Concatenate("Warning: Trigger ", _TriggerName, _NamedTrigger)
AND
Concatenate(_NamedTrigger, " is both a Oneshot Party and Oneshot Player trigger. Removing Oneshot Player entry.", _Message)
THEN
DebugBreak(_Message);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Concatenate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Concatenate)
- [Source](https://docs.baldursgate3.game/index.php?title=Concatenate)
