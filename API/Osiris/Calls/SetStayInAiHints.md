### Description

Sets if the desired `_Target` should try to stay within AIHintArea Triggers which are tagged with the defined tag in [SetAiHint](SetAiHint.md).

Setting `_Enabled`to 1 will enable this behavior while setting it to 0 will disable it.

### Full Definitions

`call SetStayInAiHints((GUIDSTRING)_Target, (INTEGER)_Enabled)`

### Example(s)

```
IF
DB_Jailbreak_Escaping(_Prisoner, _State_BoatEscape)
THEN
DB_Jailbreak_StayInBoatAiTrigger(_Prisoner);
SetAiHint(_Prisoner, _AI_HINT_UNIQUE);
SetStayInAiHints(_Prisoner, 1);
```

### See Also

- [SetAiHint](SetAiHint.md)
- [GetAiHint](../Queries/GetAiHint.md)
- [StayInAiHints](../Queries/StayInAiHints.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetStayInAiHints)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetStayInAiHints)
- [Source](https://docs.baldursgate3.game/index.php?title=SetStayInAiHints)
