// Giu lai buff vinh vien ngay ca khi chet hoac uong sua
// Cach hoat dong: moi quest se gan 1 tag cho nguoi choi, vi du: buff_strength_2
// Script tu dong kiem tra va ap lai effect neu bi mat (uong sua / chet / dang nhap lai)

const PERSISTENT_BUFFS = [
    { tag: 'buff_speed_0',           effect: 'minecraft:speed',           amp: 0 },
    { tag: 'buff_haste_0',           effect: 'minecraft:haste',           amp: 0 },
    { tag: 'buff_strength_0',        effect: 'minecraft:strength',        amp: 0 },
    { tag: 'buff_strength_1',        effect: 'minecraft:strength',        amp: 1 },
    { tag: 'buff_strength_2',        effect: 'minecraft:strength',        amp: 2 },
    { tag: 'buff_regeneration_0',    effect: 'minecraft:regeneration',    amp: 0 },
    { tag: 'buff_regeneration_1',    effect: 'minecraft:regeneration',    amp: 1 },
    { tag: 'buff_fire_resistance_0', effect: 'minecraft:fire_resistance', amp: 0 },
    { tag: 'buff_resistance_1',      effect: 'minecraft:resistance',      amp: 1 },
    { tag: 'buff_resistance_2',      effect: 'minecraft:resistance',      amp: 2 }
]

function applyPersistentBuffs(player) {
    if (!player || player.isFake()) return
    const tags = player.tags
    for (const b of PERSISTENT_BUFFS) {
        if (!tags.contains(b.tag)) continue
        const current = player.getEffect(b.effect)
        if (!current || current.getAmplifier() < b.amp || current.getDuration() < 200) {
            player.runCommandSilent(`effect give @s ${b.effect} infinite ${b.amp} true`)
        }
    }
}

PlayerEvents.loggedIn(event => {
    applyPersistentBuffs(event.player)
})

PlayerEvents.respawned(event => {
    applyPersistentBuffs(event.player)
})

// Kiem tra moi 2 giay (40 tick) de khoi phuc ngay sau khi uong sua
PlayerEvents.tick(event => {
    if (event.player.age % 40 !== 0) return
    applyPersistentBuffs(event.player)
})
