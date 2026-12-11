### Description

This call sets a `_Tag` as a priority for `_Character`’s AI, heavily boosting the AI target score. Meaning, this character will try, if possible, to target characters or items with this tag, if they are hostile towards them.

### Further Information

You can use it on items, but make sure to add the item with [AiAddInterestingItem](AiAddInterestingItem.md) as otherwise the item is not valid for targeting. And most likely that call would be enough, as it boosts the AI target score as well.

### Full Definitions

`call AddPreferredAiTargetTag((CHARACTER)_Character, (TAG)_Tag)`

### Example(s)

```
INIT:
AddPreferredAiTargetTag((CHARACTER)_Cazador, _ASTARION);

KB:
PROC
PROC_VampireAmbush_Spawns_Init()
AND
DB_VampireAmbush_Spawns(_Spawn, _, _)
THEN
AddPreferredAiTargetTag(_Spawn, (TAG)_REALLY_ASTARION);
```

### See Also

- [RemovePreferredAiTargetTag](RemovePreferredAiTargetTag.md)
- [AiAddInterestingItem](AiAddInterestingItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddPreferredAiTargetTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddPreferredAiTargetTag)
- [Source](https://docs.baldursgate3.game/index.php?title=AddPreferredAiTargetTag)
