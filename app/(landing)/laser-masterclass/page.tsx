import type { Metadata } from "next";
import LaserMasterclassPage from "@/components/landing/LaserMasterclassPage";

export const metadata: Metadata = {
    title: "Laser Dentistry Masterclass | Cosmodentofacial Academy",
    description: "Hands-on Laser Dentistry Masterclass by Cosmodentofacial Academy — master laser physics, safety protocols and advanced clinical applications.",
};

export default function Page() {
    return (
        <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Parisienne&display=swap" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alata&display=swap" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300&display=swap" />
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/bootstrap/css/bootstrap.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/animate/animate.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/animate/custom-animate.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/fontawesome/css/all.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/jarallax/jarallax.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/jquery-magnific-popup/jquery.magnific-popup.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/nouislider/nouislider.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/nouislider/nouislider.pips.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/odometer/odometer.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/swiper/swiper.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/mellis-icons/style.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/tiny-slider/tiny-slider.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/reey-font/stylesheet.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/owl-carousel/owl.carousel.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/owl-carousel/owl.theme.default.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/bxslider/jquery.bxslider.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/bootstrap-select/css/bootstrap-select.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/vegas/vegas.min.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/jquery-ui/jquery-ui.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/timepicker/timePicker.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/twenty-twenty/twentytwenty.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/vendors/nice-select/nice-select.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/css/mellis.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/assets/css/mellis-responsive.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/style.css" />
            <link rel="stylesheet" href="/lp/laser-masterclass/port-fixes.css" />

            <LaserMasterclassPage />
        </>
    );
}
