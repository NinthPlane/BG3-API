
### Full Definitions

`event SubQuestUpdateUnlocked((CHARACTER)_Character, (STRING)_SubQuestID, (STRING)_StateID)`

### Example(s)

```
IF
SubQuestUpdateUnlocked(_Character, "LOW_FindBhaalTemple_FollowMurders", _ValeriaSavedQuestStep)
AND
DB_LOW_SaveValeriaQuestSteps(_ValeriaSavedQuestStep)
THEN
PROC_GLO_Backgrounds_CompleteGoal((CHARACTER)_Character, "Act3_Acolyte_MurderTribunalRejected");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_GLO_Backgrounds_Goals)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SubQuestUpdateUnlocked)
