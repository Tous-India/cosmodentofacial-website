import "/public/assets/css/plugins/bootstrap.min.css";
import "/public/assets/css/plugins/aos.css";
import "/public/assets/css/plugins/nice-select.css";
import "/public/assets/css/plugins/barfiller.css";
import "/public/assets/css/style.css";

import FontAwesomeLoader from "@/components/FontAwesomeLoader";

export default function SiteLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <FontAwesomeLoader />
            {children}
        </>
    );
}
