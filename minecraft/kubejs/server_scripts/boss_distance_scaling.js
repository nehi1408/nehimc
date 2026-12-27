// Tang suc manh Boss theo khoang cach tu diem (0, 0)
// Cu moi 500 block tinh tu (0, 0): +15% mau (HP) va +10% sat thuong (Attack Damage)
// Gioi han toi da: +300% HP va +200% sat thuong de van choi can bang

const SCALED_BOSSES = [
    'minecraft:wither',
    'minecraft:ender_dragon',
    'cataclysm:netherite_monstrosity',
    'cataclysm:ignis',
    'cataclysm:ender_guardian',
    'cataclysm:the_harbinger',
    'cataclysm:the_leviathan',
    'cataclysm:ancient_remnant',
    'cataclysm:maledictus'
]

EntityEvents.spawned(event => {
    const entity = event.entity
    if (!entity || !entity.isLiving()) return
    if (!SCALED_BOSSES.includes(entity.type.toString())) return

    const dx = entity.x
    const dz = entity.z
    const dist = Math.sqrt(dx * dx + dz * dz)
    const tiers = Math.floor(dist / 500)
    if (tiers <= 0) return

    // Tranh cong don nhieu lan neu entity da duoc scale
    if (entity.persistentData.getBoolean('distance_scaled')) return
    entity.persistentData.putBoolean('distance_scaled', true)

    const hpBonus = Math.min(tiers * 0.15, 3.0)
    const dmgBonus = Math.min(tiers * 0.10, 2.0)

    const maxHpAttr = entity.getAttribute('minecraft:generic.max_health')
    if (maxHpAttr) {
        const newHp = maxHpAttr.getBaseValue() * (1 + hpBonus)
        maxHpAttr.setBaseValue(newHp)
        entity.setHealth(newHp)
    }

    const dmgAttr = entity.getAttribute('minecraft:generic.attack_damage')
    if (dmgAttr) {
        const newDmg = dmgAttr.getBaseValue() * (1 + dmgBonus)
        dmgAttr.setBaseValue(newDmg)
    }
})
