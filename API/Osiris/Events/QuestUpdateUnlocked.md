
### Full Definitions

`event QuestUpdateUnlocked((CHARACTER)_Character, (STRING)_TopLevelQuestID, (STRING)_StateID)`

### Example(s)

```
IF
QuestUpdateUnlocked(_, _QuestId, _StepId)
AND
DB_ORI_Laezel_QuestPriorityStepList(_Priority, _QuestId, _StepId)
AND
NOT DB_ORI_Laezel_QuestCurrentPriority(_QuestId, _Priority)
AND
DB_ORI_Laezel_QuestCurrentPriority(_QuestId, _PreviousPriority)
THEN
NOT DB_ORI_Laezel_QuestCurrentPriority(_QuestId, _PreviousPriority);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Origin_Laezel_PostEA)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestUpdateUnlocked)
