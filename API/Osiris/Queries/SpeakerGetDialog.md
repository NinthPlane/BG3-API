
### Full Definitions

`query SpeakerGetDialog((GUIDSTRING)_Speaker, (INTEGER)_AllowAutomatedDialogs, [out](DIALOGRESOURCE)_Dialog, [out](INTEGER)_InstanceID)`

### Example(s)

```
IF
DB_LOW_SorcerousSundries_StartedConfrontation(1)
AND
DB_DialogNPCs(_LorroakanDialogueID,S_LOW_Lorroakan_a9d4b71d-b0ef-429e-8210-6dc8be986ee9,_)
AND
SpeakerGetDialog(S_LOW_Lorroakan_a9d4b71d-b0ef-429e-8210-6dc8be986ee9,0,(DIALOGRESOURCE) LOW_SorcerousSundries_Lorroakan_b206fd7c-7992-6d5f-51f4-0943a92f3d48,_ID)
AND
DB_DialogSpeakers(_ID,_Player,4)
THEN
DB_LOW_SorcerousSundries_InterruptedLorroakan((CHARACTER)_Player);
PROC_ForceStopDialog((CHARACTER)_Player);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_SorcerousSundries)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SpeakerGetDialog)
