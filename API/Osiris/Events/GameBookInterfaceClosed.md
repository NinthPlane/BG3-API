
### Full Definitions

`event GameBookInterfaceClosed((ITEM)_Item, (CHARACTER)_Character)`

### Example(s)

```
IF
GameBookInterfaceClosed((ITEM)S_LOW_VoloFate_SlayerGuidebook_14631f45-3a21-436a-97b0-211a3acaccc0,_Player)
AND
NOT DB_GlobalFlag((FLAG)LOW_VoloFate_State_PlayersReadSlayerGuidebook_f051229c-d3b1-43eb-a3b5-c0fabaa4760e)
AND
DB_Players(_Player)
AND
DB_PartyMembers(_PartyMember)
AND
DB_GLO_Playable(_PartyMember)
THEN
AddPassive(_PartyMember,"LOW_VoloFate_SlayerKnowledge");
PROC_GlobalSetFlagAndCache((FLAG)LOW_VoloFate_State_PlayersReadSlayerGuidebook_f051229c-d3b1-43eb-a3b5-c0fabaa4760e);
PROC_LOW_Unlock_Slayer_DeathGrowl();
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_VoloFate)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GameBookInterfaceClosed)
