
### Full Definitions

`query QuestIsAccepted((CHARACTER)_Character, (STRING)_Quest, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_Origins_CompanionLeavePermanently((CHARACTER)S_Player_Wyll_c774d764-4a17-48dc-b470-32ace9ce447d, _)
AND
DB_Players(_Player)
AND
QuestIsAccepted(_Player, "ORI_COM_Wyll", 1)
THEN
QuestUpdate(_Player, "ORI_COM_Wyll", "BrokenAbandoned");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_OriginMoments_Wyll)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestIsAccepted)
