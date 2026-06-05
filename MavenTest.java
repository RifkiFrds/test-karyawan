package org.apache.maven.cli;

public class MavenTest {
    public static void main(String[] args) {
        try {
            System.setProperty("maven.home", "C:\\Users\\Rifki\\Desktop\\test-karyawan\\maven");
            System.setProperty("maven.multiModuleProjectDirectory", "C:\\Users\\Rifki\\Desktop\\test-karyawan");
            System.setProperty("user.home", "C:\\Users\\Rifki\\Desktop\\test-karyawan\\home");
            
            MavenCli cli = new MavenCli();
            CliRequest req = new CliRequest(new String[]{"-v"}, null);
            
            System.out.println("Calling initialize...");
            cli.initialize(req);
            System.out.println("Initialize succeeded.");
            
            System.out.println("Calling cli...");
            cli.cli(req);
            System.out.println("Cli succeeded.");
            
            System.out.println("Calling logging...");
            cli.logging(req);
            System.out.println("Logging succeeded.");
            
        } catch (Throwable t) {
            System.out.println("CAUGHT EXCEPTION:");
            t.printStackTrace(System.out);
            if (t.getCause() != null) {
                System.out.println("UNDERLYING CAUSE:");
                t.getCause().printStackTrace(System.out);
            }
        }
    }
}
