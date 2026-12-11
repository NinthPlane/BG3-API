
### Full Definitions

`event QuestAccepted((CHARACTER)_Character, (STRING)_QuestID)`

### Example(s)

```
IF
QuestAccepted(_, "GLO_Moonrise_SUB_MarcusCapture")
AND
NOT DB_GlobalFlag(MOO_PartyProgress_EnteredMoonrise_278dff38-c7e5-4699-9cb9-6d66ef3c9030)
THEN
QuestUpdate("GLO_Moonrise", "InfiltratorStart_Reach");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_GLO_MainJournal)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestAccepted)
