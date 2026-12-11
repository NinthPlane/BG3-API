### Full Definitions

`khonsu function HasAnyHaste(entity)`

```lua
function HasAnyHaste(entity)
    local entity = entity or context.Source
    return HasAnyStatus({'HASTE','ALCH_ELIXIR_BLOODLUST_TEMPAP','POTION_OF_SPEED','MAG_CELESTIAL_HASTE','HASTE_SURFACE', 'CONS_DRUG_STIMULANT','TAD_MIND_SANCTUARY_HASTE'}, {}, {}, entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
