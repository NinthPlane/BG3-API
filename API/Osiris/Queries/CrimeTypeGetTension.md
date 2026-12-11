### Description

This system query returns the `_Tension` of the main disturbance `_CrimeType` as defined in the **stats editor**.

### Further Information

Not to be confused with [CrimeGetTension](CrimeGetTension.md) which returns the tension of a specific disturbance.

`_Tension` is a numeric value that is applied to an area to modify reactions and triggers alarm. It represents how likely the NPCs are to let you get away with a crime. Different crimes will raise the tension, and you can get the current tension level by using the subject query.

You could use the subject query to make some custom modification to your region if the tension goes above a certain level. For example, guards in our systems are designed to **upgrade their equipment** when the tension passes a certain point.

### Full Definitions

`query CrimeTypeGetTension((STRING)_CrimeType, [out](INTEGER)_Tension)`

### See Also

- [CrimeGetTension](CrimeGetTension.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeTypeGetTension)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeTypeGetTension)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeTypeGetTension)
