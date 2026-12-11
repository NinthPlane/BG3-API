### Description

This event is thrown when interrogation for disturbance of `_CrimeID` is reset on a `_Criminal`, through the use of [CrimeResetInterrogationForCriminals](../Calls/CrimeResetInterrogationForCriminals.md).

### Further Information

- This event is not one we should work with, it’s there to handle some edge cases of our disturbance interrogation flow.
- The common case for the reset is if the dialog fails to start or if the interrogation is cancelled.

### Full Definitions

`event OnCrimeResetInterrogationForCriminal((INTEGER)_CrimeID, (CHARACTER)_Criminal)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnCrimeResetInterrogationForCriminal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnCrimeResetInterrogationForCriminal)
- [Source](https://docs.baldursgate3.game/index.php?title=OnCrimeResetInterrogationForCriminal)
