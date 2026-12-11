### Description

Sets the `_AiHint` tag that will be used by the `_Target` if they are enabled to use Ai Hints.

### Full Definitions

`call SetAiHint((GUIDSTRING)_Target, (TAG)_AiHint)`

### Example(s)

```
IF
StatusRemoved((CHARACTER)_GateMaster, "OPENGATE_CHANNEL", _, _)
AND
DB_GithyankiGishAIHints(_GateMaster, _Gish)
THEN
SetAiHint(_Gish, NULL_00000000-0000-0000-0000-000000000000);
SetStayInAiHints(_Gish, 0);
```

### See Also

- [SetStayInAiHints](SetStayInAiHints.md)
- [GetAiHint](../Queries/GetAiHint.md)
- [StayInAiHints](../Queries/StayInAiHints.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetAiHint)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetAiHint)
- [Source](https://docs.baldursgate3.game/index.php?title=SetAiHint)
