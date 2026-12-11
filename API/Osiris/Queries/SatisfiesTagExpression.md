### Description

Checks if the `_Target` satisfies the specified `_TagExpression`.

### Further Information

`_TagExpression` - A tag expression is a string that represents a logic expression involving tags, *and* (**&**), *or* (**|**), and *not* (**!**) operators.

e.g. `SatisfiesTagExpression(_Target, "TagA & TagB", _Bool)`

Returns true if `_Target` has both TagA and TagB

### Full Definitions

`query SatisfiesTagExpression((GUIDSTRING)_Target, (STRING)_TagExpression, [out](INTEGER)_Bool)`

### Example(s)

```
IF
AddedTo(_Corpse,_Player,_)
AND
DB_Players((CHARACTER)_Player)
AND
DB_QuestIsOpened("WYR_Windmill")
AND
QRY_QuestUpdateIsUnlockedForAny("WYR_Windmill","FindBody")
AND
NOT QRY_QuestUpdateIsUnlockedForAny("WYR_Windmill","ReturnBody")
AND
SatisfiesTagExpression(_Corpse,"DEFEATED & HUMANOID & !PLAYABLE",1)
THEN
QuestUpdate("WYR_Windmill", "ReturnBody");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SatisfiesTagExpression)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SatisfiesTagExpression)
- [Source](https://docs.baldursgate3.game/index.php?title=SatisfiesTagExpression)
