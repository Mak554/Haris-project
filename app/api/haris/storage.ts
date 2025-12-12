export interface Delegation {
    id: string;
    nationalId: string;
    service: string;
    officeNumber: string;
    createdAt: Date;
    expiresAt: Date;
    status: 'active' | 'revoked' | 'expired';
}

const globalForDelegations = global as unknown as { delegations: Map<string, Delegation> };

const delegations = globalForDelegations.delegations || new Map<string, Delegation>();

if (process.env.NODE_ENV !== 'production') {
    globalForDelegations.delegations = delegations;
}

export const storage = {
    addDelegation: (delegation: Delegation) => {
        console.log('Adding delegation to storage:', delegation.id);
        delegations.set(delegation.id, delegation);
        console.log('Current storage size:', delegations.size);
    },
    getDelegation: (id: string): Delegation | undefined => {
        const d = delegations.get(id);
        console.log('Getting delegation from storage:', id, d ? 'FOUND' : 'NOT FOUND');
        return d;
    },
    revokeDelegation: (id: string): boolean => {
        const delegation = delegations.get(id);
        if (delegation) {
            console.log('Revoking delegation:', id);
            // Must update the object in the map
            delegations.set(id, { ...delegation, status: 'revoked' });
            return true;
        }
        console.log('Revoke failed: Delegation not found', id);
        return false;
    }
};
