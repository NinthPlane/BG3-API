
### Full Definitions

`call QuestUpdateRevert((CHARACTER)_Character, (STRING)_QuestID, (STRING)_StateID)`

### Example(s)

```
PROC
PROC_ApplySavegamePatches()
AND
QRY_BG3_SaveGameIsOlderThan("Release Patch 8")
AND
NOT DB_GlobalFlag(LOW_MurderTribunal_Knows_WordOfPassage_839150e6-d168-4c89-a980-68b9e9f60556)
AND
DB_Players(_Player)
AND
QuestUpdateIsUnlocked(_Player, "LOW_FindBhaalTemple", "MurderTribunal_KillTwoVictims", 1)
AND
QRY_OnlyOnce("GUSX-2099")
THEN
QuestUpdateRevert(_Player, "LOW_FindBhaalTemple", "MurderTribunal_KillTwoVictims");
DB_BUGFIX_Marker("GUSX-2099");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_Act3b_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestUpdateRevert)
