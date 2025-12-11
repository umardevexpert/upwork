import MainArea from "../components/MainArea";
import ProfileIntro from "../components/ProfileIntro";
import Testimonials from "../components/Testimonials";
import Certifications from "../components/Certifications";
import EmploymentHistory from "../components/EmploymentHistory";
import OtherExperiences from "../components/OtherExperiences";

export default function Page() {
    return (
        <main className="min-h-screen max-w-[1104px] mx-auto px-0 md:px-0">
            <ProfileIntro />
            <MainArea />
            <Testimonials />
            <Certifications />
            <EmploymentHistory />
            <OtherExperiences />
        </main>
    );
}
