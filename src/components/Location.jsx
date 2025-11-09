import { useEffect, useState } from "react";
import { IoMdPin } from "react-icons/io";

export default function Location() {
    const [areaName, setAreaName] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAreaName = async (latitude, longitude) => {
            try {
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
                );

                if (!response.ok) throw new Error("Failed to fetch location.");

                const data = await response.json();
                if (data && data.display_name) {
                    const parts = data.display_name.split(",");
                    const cityName = parts[0].trim();
                    setAreaName(cityName);
                } else {
                    setAreaName("Unknown");
                }
            } catch (err) {
                setAreaName("Unavailable");
            } finally {
                setLoading(false);
            }
        };

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    fetchAreaName(latitude, longitude);
                },
                () => {
                    setAreaName("Location off");
                    setLoading(false);
                }
            );
        } else {
            setAreaName("Not supported");
            setLoading(false);
        }
    }, []);

    return (
        <div className="m-4 text-[13px] flex items-center justify-center gap-1 font-medium text-[#5e697a] ">
            <IoMdPin size={16} className="text-[#636e7c]" />
            Ship to
            <span className="truncate text-[#b1b7ba]">
                {loading ? "Detecting..." : areaName}
            </span>
        </div>
    );
}
