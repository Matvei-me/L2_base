function getNetworkBlockAndHost(ip, subnet) {
    function toOctets(str) {
        return str.split('.').map(Number);
    }

    const ipOctets = toOctets(ip);
    const subnetOctets = toOctets(subnet);

    const networkBlock = ipOctets.map((octet, i) => octet & subnetOctets[i]).join('.');
    const hostIdentifier = ipOctets.map((octet, i) => octet & (~subnetOctets[i] & 255)).join('.');

    return [networkBlock, hostIdentifier];
}
