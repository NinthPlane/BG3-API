
### Full Definitions

`query QuestIsClosed((STRING)_Quest, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_BG3_SaveGamePatches_GUS310957_QuestAdvancedFarEnough(_Player)
AND
QuestIsClosed("FOR_DangerousBook", 1)
THEN
DB_NOOP(1);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_Act1_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestIsClosed)
