
### Full Definitions

`query DialogSpeakerHasLines((DIALOGRESOURCE)_Dialog, (INTEGER)_SpeakerSlot, [out](INTEGER)_HasLines)`

### Example(s)

```
QRY
QRY_SpeakerIsAvailableForDialogSlot((GUIDSTRING)_Speaker,(DIALOGRESOURCE)_Dialog,(INTEGER)_SpeakerSlot,(INTEGER)_AllowStartIfCombat,(GUIDSTRING)_TargetSpeaker)
AND
_Speaker != NULL_00000000-0000-0000-0000-000000000000
AND
NOT DB_DialogStart_SpeakerReserved(_Speaker)
AND
IsSpeakerReserved(_Speaker,0)
AND
QRY_DialogShouldDropMutingStatussesForSpeaker_Intern(_Dialog, _Speaker)
AND
DB_QRYRTN_DialogShouldDropMutingStatussesForSpeaker_Intern(_DropMutedStatusses)
AND
QRY_DialogShouldIgnoreMutingStatusses(_Dialog,_TargetSpeaker,_Speaker)
AND
DB_QRYRTN_DialogShouldIgnoreMutingStatusses(_IgnoreMutedStatusses)
AND
DB_LogicOr(_DropMutedStatusses,_IgnoreMutedStatusses,_AllowMutedStatusses)
AND
DialogSpeakerHasLines(_Dialog,_Speakerslot,_HasLines)
AND
DialogAllowDeadSpeakers(_Dialog,_AllowDeadSpeakers)
AND
QRY_SpeakerIsAvailableLinesCheck(_Speaker,_HasLines,_AllowStartIfCombat,_AllowMutedStatusses,_AllowDeadSpeakers)
THEN
DB_NOOP(1);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.QRY_Characters)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogSpeakerHasLines)
