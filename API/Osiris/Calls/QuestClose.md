
### Full Definitions

`call QuestClose((STRING)_QuestID)`

### Example(s)

```
IF
FlagSet((FLAG)LOW_BlushingMermaid_State_HagIsTrulyDead_c7c3e64d-dcfc-431b-a224-535a0c4a8e9c,_,_)
AND
NOT DB_QuestIsOpened("LOW_BreakHagHex")
THEN
QuestClose("LOW_BreakHagHex");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_HagSurvivorsSupportGroup)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestClose)
