### Description

This call removes the AI target score for this tag that was set with [AddPreferredAiTargetTag](AddPreferredAiTargetTag.md).

### Full Definitions

`call RemovePreferredAiTargetTag((CHARACTER)_Character, (TAG)_Tag)`

### Example(s)

```
PROC
PROC_VampireAmbush_SpawnEscaped((CHARACTER)_Spawn)
THEN
RemovePreferredAiTargetTag(_Spawn, (TAG)_REALLY_ASTARION);
```

### See Also

- [AddPreferredAiTargetTag](AddPreferredAiTargetTag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemovePreferredAiTargetTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemovePreferredAiTargetTag)
- [Source](https://docs.baldursgate3.game/index.php?title=RemovePreferredAiTargetTag)
