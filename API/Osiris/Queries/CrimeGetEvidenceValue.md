### Description

Returns the combined value of the evidence for a particular disturbance/crime.

Parameters:

- `_CrimeID`: the ID of the disturbance/crime
- `_GoldValue`: the calculated value

### Further Information

This calculated value is usually less that what you see in the trade interface because it does not include any attitude modifiers.

### Full Definitions

`query CrimeGetEvidenceValue((INTEGER)_CrimeID, [out](INTEGER)_GoldValue)`

### Example(s)

```
QRY
QRY_CRIME_GetEvidenceCompensationValue((INTEGER)_CrimeID)
AND
CrimeGetEvidenceValue(_CrimeID,_GoldValue)
AND
IntegerProduct(_GoldValue,2,_Compensation)
AND
_Compensation >= 10
THEN
DB_QRYRTN_CRIME_GetEvidenceCompensationValue(_Compensation);
```

### See Also

- [CrimeTransferEvidenceTo](../Calls/CrimeTransferEvidenceTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetEvidenceValue)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetEvidenceValue)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetEvidenceValue)
