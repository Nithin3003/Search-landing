import * as React from 'react';
import { Html, Body, Container, Text, Heading, Hr, Section } from '@react-email/components';

interface WelcomeEmailProps {
  userFirstname?: string;
  referralCode: string;
  referralLink: string;
}

export const WelcomeEmail = ({ 
  userFirstname = "there", 
  referralCode = "ABC123",
  referralLink = "https://studysearch.com"
}: WelcomeEmailProps) => (
  <Html>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Welcome to the inner circle.</Heading>
        
        <Text style={text}>Hey {userFirstname},</Text>
        
        <Text style={text}>
          Thanks for joining the waitlist for <strong>StudySearch</strong>.
        </Text>
        
        <Text style={text}>
          I'm building this because I got tired of having 20 tabs open just to find one good machine learning tutorial and the dataset to go with it.
        </Text>
        
        <Text style={text}>
          Since you are here early, you are officially a <strong>Founding Member</strong>.
        </Text>
        
        <Section style={codeBox}>
          <Text style={codeText}>Your Code: <strong>FOUNDER50</strong></Text>
          <Text style={subText}>(Use this code for exclusive early access benefits)</Text>
        </Section>
        
        <Hr style={hr} />
        
        <Text style={text}>
          <strong>Quick question:</strong> What is the one site you search the most? (YouTube or GitHub?)
        </Text>
        
        <Text style={text}>
          Hit reply and let me know—I read every email.
        </Text>

        <Hr style={hr} />
        
        <Section style={bonusBox}>
          <Heading style={h2}>🎁 Bonus: Get Pro FREE (1 Year)!</Heading>
          <Text style={bonusText}>
            Refer 5 friends and unlock a full year of StudySearch Pro absolutely free!
          </Text>
          <Section style={referralBox}>
            <Text style={referralLabel}>Your unique referral code:</Text>
            <Text style={referralCodeText}>{referralCode}</Text>
          </Section>
          <Text style={referralLinkText}>
            Share your referral link:<br />
            <a href={referralLink} style={link}>{referralLink}</a>
          </Text>
        </Section>
        
        <Text style={text}>
          Best,<br />
          The StudySearch Team
        </Text>
      </Container>
    </Body>
  </Html>
);

// Styles
const main = {
  backgroundColor: '#ffffff',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: '0 auto',
  padding: '20px 0 48px',
  maxWidth: '560px',
};

const h1 = {
  fontSize: '24px',
  fontWeight: '600',
  lineHeight: '1.1',
  color: '#484848',
  marginBottom: '20px',
};

const h2 = {
  fontSize: '20px',
  fontWeight: '600',
  lineHeight: '1.1',
  color: '#ffffff',
  margin: '0 0 12px 0',
};

const text = {
  fontSize: '16px',
  lineHeight: '1.6',
  color: '#484848',
  marginBottom: '16px',
};

const codeBox = {
  background: '#f4f4f4',
  borderRadius: '8px',
  padding: '20px',
  textAlign: 'center' as const,
  margin: '24px 0',
};

const codeText = {
  fontSize: '20px',
  margin: '0 0 8px 0',
  color: '#000',
  fontWeight: '600',
};

const subText = {
  fontSize: '13px',
  margin: '0',
  color: '#666',
};

const hr = {
  borderColor: '#e6e6e6',
  margin: '24px 0',
};

const bonusBox = {
  background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
  borderRadius: '12px',
  padding: '24px',
  margin: '24px 0',
  textAlign: 'center' as const,
};

const bonusText = {
  fontSize: '15px',
  color: '#ffffff',
  margin: '0 0 16px 0',
  opacity: 0.95,
};

const referralBox = {
  backgroundColor: 'rgba(255,255,255,0.2)',
  borderRadius: '8px',
  padding: '16px',
  margin: '16px 0',
};

const referralLabel = {
  fontSize: '12px',
  color: '#ffffff',
  margin: '0 0 8px 0',
  opacity: 0.9,
};

const referralCodeText = {
  fontSize: '24px',
  fontWeight: 'bold',
  color: '#ffffff',
  margin: '0',
  letterSpacing: '2px',
};

const referralLinkText = {
  fontSize: '14px',
  color: '#ffffff',
  margin: '16px 0 0 0',
  opacity: 0.9,
};

const link = {
  color: '#ffffff',
  textDecoration: 'underline',
};
