
### Full Definitions

`call AppendShapeshiftStates((GUIDSTRING)_TargetObject, (GUIDSTRING)_SourceObject)`

### Example(s)

```
PROC
PROC_StartDialog_AddExtraSpeakers((DIALOGRESOURCE)LOW_HouseOfHope_HopeSpirit01_32a22a1a-6052-0556-509b-a30105e5f4dc, _Id)
AND
DialogGetInvolvedPlayer(_ID, 1, _Player)
THEN
Transform((CHARACTER)S_LOW_HouseOfHope_PlayerDummyForHope_e7b247ee-91f1-432f-b790-e351d3c4991d, _Player, (SHAPESHIFTRULE)DisguiseWithCustomLooksKeepNameAndIcon_b40d9ab4-57a7-4632-b8d7-188904b00606);
AppendShapeshiftStates((CHARACTER)S_LOW_HouseOfHope_PlayerDummyForHope_e7b247ee-91f1-432f-b790-e351d3c4991d, (CHARACTER)_Player);
Equip((CHARACTER)S_LOW_HouseOfHope_PlayerDummyForHope_e7b247ee-91f1-432f-b790-e351d3c4991d, S_LOW_HouseOfHope_DebtorClothes00_2c6b7756-d343-484b-b5fc-eb4adcce977b);
PROC_DialogAddSpeakingActor(_Id, (CHARACTER)S_LOW_HouseOfHope_PlayerDummyForHope_e7b247ee-91f1-432f-b790-e351d3c4991d);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_HouseOfHope2)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AppendShapeshiftStates)
