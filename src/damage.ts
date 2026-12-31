import OBR from '@owlbear-rodeo/sdk';
import { CLASH, META } from './keys';

/** Right-click field for monster damage and healing (GM only). */
OBR.onReady(() => {
    const url = new URL('damage.html', window.location.href);
    // The keys go in the hash, so Owlbear's own query parameters stay untouched.
    url.hash = new URLSearchParams({ hp: CLASH.hp, max: CLASH.hpMax }).toString();
    OBR.contextMenu.create({
        id: 'lss-obr/damage',
        icons: [{
            icon: new URL('damage.svg', window.location.href).toString(),
            label: 'HP',
            filter: { roles: ['GM'], every: [{ key: ['metadata', META.npc], value: true }] },
        }],
        embed: { url: url.toString(), height: 56 },
    });
});
