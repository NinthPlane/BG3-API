### Description

Returns whether the disturbance/crime definition of a particular disturbance type has a certain property.

Parameters:

- `_DisturbanceType`: the name of the disturbance/crime type to check, as defined in stats
- `_DisturbanceProperty`: the property to check
- `_HasProperty`: `1` if the disturbance’s definition has the property, `0` if not

### Full Definitions

`query CrimeTypeHasProperty((STRING)_DisturbanceType, (DISTURBANCEPROPERTY)_DisturbanceProperty, [out](INTEGER)_HasProperty)`

### Example(s)

```
QRY
QRY_CRIME_BlockRegisterCrime((CHARACTER)_Char,(STRING)_CrimeType,(INTEGER)_StoryActionID,(GUIDSTRING)_Evidence,(CHARACTER)_Victim,(INTEGER)_CrimeID)
AND
CrimeTypeHasProperty(_CrimeType,(DISTURBANCEPROPERTY)_BlockIfPlayerInCombat,1)
AND
DB_PartyMembers(_Char)
AND
DB_Is_InCombat(_Char,_)
THEN
DB_NOOP(1);
```

### See Also

- [CrimeHasProperty](CrimeHasProperty.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeTypeHasProperty)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeTypeHasProperty)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeTypeHasProperty)
