
export interface IpData {
    ip: string;
    network: {
        cidr: string;
        hosts: {
            start: string;
            end: string;
        };
        autonomous_system: {
            asn: number;
            name: string;
            organization: string;
            country: string;
            rir: string;
        };
    };
    location: {
        city: string;
        country: string;
        timezone: string;
        latitude: number;
        longitude: number;
    };
}

export interface MapMarkerProps {
    position: [number, number];
}