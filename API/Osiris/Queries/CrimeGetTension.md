### Description

This system query returns the `_Tension` of disturbance with `_CrimeID`.

### Further Information

`_Tension` is a numeric value that is applied to an area to modify reactions and triggers alarm. It represents how likely the NPCs are to let you get away with a crime. Different crimes will raise the tension, and you can get the current tension level by using the subject query.

You could use the subject query to make some custom modification to your region if the tension goes above a certain level. For example, guards in our systems are designed to **upgrade their equipment** when the tension passes a certain point.

### Full Definitions

`query CrimeGetTension((INTEGER)_CrimeID, [out](INTEGER)_Tension)`

### See Also

- [CrimeGetType](CrimeGetType.md)
- [CrimeGetDetectionRange](CrimeGetDetectionRange.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetTension)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetTension)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetTension)
