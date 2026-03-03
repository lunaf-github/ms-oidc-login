import dotenv from 'dotenv';
import passport from 'passport';
import { OIDCStrategy } from 'passport-azure-ad';
dotenv.config();

const initPassport = async () => {
    const azureADConfig = {
        // The endpoint used by the client to retreive a set of public keys 
        identityMetadata: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/v2.0/.well-known/openid-configuration`,
        clientID: process.env.AZURE_CLIENT_ID,
        clientSecret: process.env.AZURE_CLIENT_SECRET, 
        responseType: process.env.RESPONSE_TYPE,
        responseMode: process.env.RESPONSE_MODE,

        // Must be HTTPS unless you set allowHttpForRedirectUrl to true
        redirectUrl: process.env.REDIRECT_URI, 

        //Set to true for local development, allows the use of http intead of https
        allowHttpForRedirectUrl: true,

        // Set to true if using Azure AD B2C
        isB2C: false, 

        // Set to true if you want to validate the issuer
        validateIssuer: false,  
        passReqToCallback: true,

        // Use cookies for session management
        useCookieInsteadOfSession: false, 
        // Required when useCookieInsteadOfSession is true. Should be replaced with secure
        // values from environment variables for production.
        // cookieEncryptionKeys: [
        //     { key: '12345678901234567890123456789012', iv: '123456789012' },
        // ],

        scope: ['openid', 'profile', 'email'], // Specify the required scopes
        loggingLevel: 'info', // Adjust logging level as needed
        // allowProtoMethodsByDefault: true, // Fix for 'invalid state' error

        // ADD THESE TWO LINES:
        // skipUserProfile: true, // Speeds up the process
    };

    const callbackFunction = (req, iss, sub, profile, accessToken, refreshToken, done) => {
        if ( accessToken ) {
            console.log( 'Received accessToken - ' + accessToken );
        }
        if ( refreshToken ) {
            console.log( 'Received refreshToken - ' + refreshToken );
        }
        if ( !profile.oid ) {
            console.log( 'Received accessToken - ' + accessToken );
            return done( new Error( "No oid found" ), null );
        }
        if ( profile ) {
            console.log( 'profile - ' + JSON.stringify( profile ) );
        }
        
        return done(null, profile);
    };

    passport.use(new OIDCStrategy(azureADConfig, callbackFunction));
};

export { initPassport };
